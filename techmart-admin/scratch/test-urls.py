import requests
import sys

def main():
    try:
        res = requests.get('http://localhost:5000/api/products?limit=15').json()
        print(f"Got {len(res)} products")
        urls = [p.get('image') or (p.get('images')[0] if p.get('images') else None) for p in res]
        print("Testing URLs...")
        errors = 0
        for url in urls:
            if not url: continue
            full_url = f"http://localhost:5000{url}" if url.startswith('/') else url
            try:
                r = requests.head(full_url, timeout=5)
                print(f"  {full_url} -> {r.status_code}")
                if r.status_code != 200:
                    errors += 1
            except Exception as e:
                print(f"  {full_url} -> ERROR {e}")
                errors += 1
        print(f"Total errors: {errors}")
        if errors > 0:
            sys.exit(1)
    except Exception as e:
        print(f"Failed to run test: {e}")
        sys.exit(1)

if __name__ == '__main__':
    main()
