#!/usr/bin/env python3
"""Phase 0 audit: export the Supabase database and storage metadata.

Reads credentials from .env.local and .env.seed. Writes to backups/<stamp>/.
Never prints secret values.
"""
from __future__ import annotations

import json
import os
import sys
import time
import urllib.error
import urllib.parse
import urllib.request
from datetime import datetime, timezone
from pathlib import Path

ROOT = Path(__file__).resolve().parent.parent
STAMP = datetime.now(timezone.utc).strftime("%Y%m%d-%H%M%S")


def resolve_out() -> Path:
    for arg in sys.argv[1:]:
        if arg.startswith("--dir="):
            return (ROOT / arg.split("=", 1)[1]).resolve()
    if "--resume" in sys.argv:
        candidates = sorted((ROOT / "backups").glob("phase0-*"))
        if candidates:
            return candidates[-1]
    return ROOT / "backups" / f"phase0-{STAMP}"


OUT = resolve_out()
RESUME = "--resume" in sys.argv
SKIP_STORAGE = "--skip-storage" in sys.argv
PAGE = 1000


def load_env() -> dict[str, str]:
    values: dict[str, str] = {}
    for name in (".env.local", ".env.seed"):
        path = ROOT / name
        if not path.exists():
            continue
        for raw in path.read_text().splitlines():
            line = raw.strip()
            if not line or line.startswith("#") or "=" not in line:
                continue
            key, value = line.split("=", 1)
            values[key.strip()] = value.strip().strip('"').strip("'")
    return values


ENV = load_env()
BASE = ENV["NEXT_PUBLIC_SUPABASE_URL"].rstrip("/")
SERVICE = ENV["SUPABASE_SERVICE_ROLE_KEY"]
ANON = ENV["NEXT_PUBLIC_SUPABASE_ANON_KEY"]
HEADERS = {
    "apikey": SERVICE,
    "Authorization": f"Bearer {SERVICE}",
    "Content-Type": "application/json",
    "User-Agent": "medil-phase0-audit/1.0",
    "Connection": "close",
}

TABLES = {
    # table: order columns (stable pagination)
    "profiles": "id",
    "courses": "id",
    "exercises": "id",
    "papers": "id",
    "daily_challenges": "date,id",
    "forum_threads": "id",
    "forum_replies": "id",
    "newsletter_subscribers": "email",
    "user_saves": "user_id,item_type,item_id",
    "user_completed": "user_id,item_id",
    "user_likes": "user_id,target_type,target_id",
    "challenge_completions": "user_id,challenge_date",
}


def request(url: str, *, method: str = "GET", headers: dict | None = None, body=None, retries: int = 4):
    data = None if body is None else json.dumps(body).encode()
    merged = dict(HEADERS)
    if headers:
        merged.update(headers)
    last_error = None
    for attempt in range(retries):
        try:
            req = urllib.request.Request(url, data=data, method=method, headers=merged)
            with urllib.request.urlopen(req, timeout=60) as response:
                content = response.read()
                return response, content
        except urllib.error.HTTPError as error:
            detail = error.read(500).decode("utf-8", "replace")
            if error.code in (429, 500, 502, 503, 504) and attempt + 1 < retries:
                last_error = f"HTTP {error.code}: {detail}"
                time.sleep(2 ** attempt)
                continue
            raise RuntimeError(f"{method} {url} -> HTTP {error.code}: {detail}") from error
        except urllib.error.URLError as error:
            if attempt + 1 < retries:
                last_error = str(error)
                time.sleep(2 ** attempt)
                continue
            raise RuntimeError(f"{method} {url} -> {error}") from error
    raise RuntimeError(f"{method} {url} -> {last_error}")


def resume_table(target: Path) -> dict | None:
    if not target.exists() or target.stat().st_size == 0:
        return None
    rows = 0
    bytes_written = 0
    max_row_bytes = 0
    max_row_id = None
    with target.open() as source:
        for line in source:
            line = line.rstrip("\n")
            if not line:
                continue
            rows += 1
            size = len(line.encode("utf-8")) + 1
            bytes_written += size
            if size > max_row_bytes:
                max_row_bytes = size
                row = json.loads(line)
                max_row_id = row.get("id") or row.get("email") or row.get("user_id")
    return {
        "table": target.stem,
        "rows": rows,
        "reported_count": rows,
        "bytes": bytes_written,
        "max_row_bytes": max_row_bytes,
        "max_row_id": max_row_id,
        "d1_row_limit_bytes": 2 * 1024 * 1024,
        "over_d1_limit": max_row_bytes >= 2 * 1024 * 1024,
        "resumed": True,
    }


def export_table(table: str, order: str) -> dict:
    rows = 0
    bytes_written = 0
    max_row_bytes = 0
    max_row_id = None
    offset = 0
    target = OUT / "tables" / f"{table}.ndjson"
    target.parent.mkdir(parents=True, exist_ok=True)
    if RESUME:
        existing = resume_table(target)
        if existing:
            return existing
    total = None
    with target.open("w") as sink:
        while True:
            query = urllib.parse.urlencode({"select": "*", "order": order})
            url = f"{BASE}/rest/v1/{table}?{query}"
            headers = {
                "Range-Unit": "items",
                "Range": f"{offset}-{offset + PAGE - 1}",
                "Prefer": "count=exact",
            }
            response, content = request(url, headers=headers)
            if total is None:
                content_range = response.headers.get("Content-Range", "")
                if "/" in content_range:
                    total = int(content_range.rsplit("/", 1)[1])
            batch = json.loads(content or b"[]")
            for row in batch:
                line = json.dumps(row, ensure_ascii=False, sort_keys=True)
                encoded = line.encode("utf-8") + b"\n"
                sink.write(line + "\n")
                rows += 1
                bytes_written += len(encoded)
                if len(encoded) > max_row_bytes:
                    max_row_bytes = len(encoded)
                    max_row_id = row.get("id") or row.get("email") or row.get("user_id")
            if len(batch) < PAGE:
                break
            offset += PAGE
    return {
        "table": table,
        "rows": rows,
        "reported_count": total,
        "bytes": bytes_written,
        "max_row_bytes": max_row_bytes,
        "max_row_id": max_row_id,
        "d1_row_limit_bytes": 2 * 1024 * 1024,
        "over_d1_limit": max_row_bytes >= 2 * 1024 * 1024,
    }


def export_auth_users() -> dict:
    target = OUT / "auth-users.json"
    all_users = []
    page = 1
    while True:
        query = urllib.parse.urlencode({"page": page, "per_page": PAGE})
        _, content = request(f"{BASE}/auth/v1/admin/users?{query}")
        payload = json.loads(content or b"{}")
        users = payload.get("users", [])
        all_users.extend(users)
        if len(users) < PAGE:
            break
        page += 1
    # Only keep fields needed for a migration; tokens and password hashes stay
    # in Supabase. Provider IDs are already present in user_metadata.
    slim = [
        {
            "id": user.get("id"),
            "email": user.get("email"),
            "created_at": user.get("created_at"),
            "last_sign_in_at": user.get("last_sign_in_at"),
            "email_confirmed_at": user.get("email_confirmed_at"),
            "providers": sorted(
                set(
                    (user.get("app_metadata") or {}).get("providers")
                    or ([user.get("app_metadata", {}).get("provider")] if user.get("app_metadata", {}).get("provider") else [])
                    or [
                        identity.get("provider")
                        for identity in (user.get("identities") or [])
                        if identity.get("provider")
                    ]
                )
            ),
            "user_metadata": user.get("user_metadata") or {},
            "app_metadata": {
                key: user.get("app_metadata", {}).get(key)
                for key in ("provider", "providers")
            },
        }
        for user in all_users
    ]
    target.write_text(json.dumps(slim, ensure_ascii=False, indent=2) + "\n")
    return {
        "users": len(slim),
        "with_email": sum(1 for user in slim if user.get("email")),
        "providers": {
            provider: sum(1 for user in slim if provider in user["providers"])
            for provider in sorted({p for user in slim for p in user["providers"]})
        },
        "file": str(target.relative_to(ROOT)),
    }


def list_bucket(bucket: dict) -> dict:
    objects: list[dict] = []
    seen_prefixes: set[str] = set()

    def walk(prefix: str):
        if prefix in seen_prefixes:
            return
        seen_prefixes.add(prefix)
        offset = 0
        while True:
            body = {
                "prefix": prefix,
                "limit": PAGE,
                "offset": offset,
            }
            _, content = request(
                f"{BASE}/storage/v1/object/list/{urllib.parse.quote(bucket['name'])}",
                method="POST",
                body=body,
            )
            entries = json.loads(content or b"[]")
            for entry in entries:
                name = entry.get("name") or ""
                full = f"{prefix}{name}"
                metadata = entry.get("metadata") or {}
                is_folder = entry.get("id") is None and not metadata
                if is_folder:
                    walk(full.rstrip("/") + "/")
                else:
                    objects.append(
                        {
                            "bucket": bucket["name"],
                            "name": full,
                            "id": entry.get("id"),
                            "updated_at": entry.get("updated_at"),
                            "created_at": entry.get("created_at"),
                            "last_accessed_at": entry.get("last_accessed_at"),
                            "size": metadata.get("size"),
                            "mimetype": metadata.get("mimetype"),
                            "cache_control": metadata.get("cacheControl"),
                            "etag": metadata.get("eTag"),
                        }
                    )
            if len(entries) < PAGE:
                break
            offset += PAGE

    walk("")
    objects.sort(key=lambda item: item["name"])
    target = OUT / "storage" / f"objects-{bucket['name']}.json"
    target.parent.mkdir(parents=True, exist_ok=True)
    target.write_text(json.dumps(objects, ensure_ascii=False, indent=2) + "\n")
    total_bytes = sum(item["size"] or 0 for item in objects)
    return {
        "id": bucket.get("id"),
        "name": bucket.get("name"),
        "public": bucket.get("public"),
        "file_size_limit": bucket.get("file_size_limit"),
        "objects": len(objects),
        "bytes": total_bytes,
        "file": str(target.relative_to(ROOT)),
    }


def main() -> None:
    OUT.mkdir(parents=True, exist_ok=RESUME)
    manifest: dict = {
        "created_at": datetime.now(timezone.utc).isoformat(),
        "supabase_url": BASE,
        "tables": {},
        "auth": {},
        "storage": {},
    }

    print(f"Exporting to {OUT}", flush=True)
    failures = []
    for table, order in TABLES.items():
        try:
            result = export_table(table, order)
            manifest["tables"][table] = result
            print(
                f"  {table}: {result['rows']} rows"
                + (f" (max row {result['max_row_bytes']:,} B)" if result["rows"] else "")
                + (" [resumed]" if result.get("resumed") else ""),
                flush=True,
            )
        except Exception as error:  # keep going: a missing table should not abort everything
            failures.append({"table": table, "error": str(error)})
            print(f"  {table}: FAILED — {error}", file=sys.stderr)

    manifest["auth"] = export_auth_users()
    print(f"  auth users: {manifest['auth']['users']}")

    if SKIP_STORAGE:
        manifest["failures"] = failures
        (OUT / "manifest.json").write_text(json.dumps(manifest, ensure_ascii=False, indent=2) + "\n")
        print(f"Manifest: {OUT / 'manifest.json'} (storage skipped)")
        return

    _, content = request(f"{BASE}/storage/v1/bucket")
    buckets = json.loads(content or b"[]")
    (OUT / "storage").mkdir(parents=True, exist_ok=True)
    (OUT / "storage" / "buckets.json").write_text(
        json.dumps(buckets, ensure_ascii=False, indent=2) + "\n"
    )
    for bucket in buckets:
        try:
            result = list_bucket(bucket)
            manifest["storage"][bucket.get("name", bucket.get("id"))] = result
            print(
                f"  bucket {result['name']}: {result['objects']} objects, "
                f"{result['bytes']:,} bytes"
            )
        except Exception as error:
            failures.append({"bucket": bucket.get("name"), "error": str(error)})
            print(f"  bucket {bucket.get('name')}: FAILED — {error}", file=sys.stderr)

    manifest["failures"] = failures
    (OUT / "manifest.json").write_text(json.dumps(manifest, ensure_ascii=False, indent=2) + "\n")
    print(f"Manifest: {OUT / 'manifest.json'}")
    if failures:
        print(f"{len(failures)} failure(s); see manifest", file=sys.stderr)


if __name__ == "__main__":
    main()
