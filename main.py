from indexer import build_index
from searchengine import search

def main():
    # Folder containing multi-country port data, shipping logs, and cargo reports
    data_directory = "latam_port_data"
    
    print("=" * 75)
    print("BAJILLION-ENGINE-LATAM-TRADE-LOGISTICS-TEXT-INDEXER")
    print("Cross-Country Port Logistics, Shipping Lines & Cargo Data Analysis")
    print("=" * 75)
    print(f"Indexing maritime asset repository: './{data_directory}'...")
    
    # Initialize the data map pipeline
    index = build_index(data_directory)
    print("System status: Port database fully mapped and searchable.\n")
    
    # Continuous terminal operation loop
    while True:
        query = input("Enter Port, Cargo, or Vessel Keywords (Press Enter to Exit): ").strip()
        
        if not query:
            print("Shutting down maritime indexing engine. Safe harbor achieved.")
            break
            
        matches = search(query, index)
        
        print(f"\nSearch results for parameters '{query}':")
        if not matches:
            print("[-] No terminal manifests or infrastructure reports match those keywords.\n")
        else:
            counter = 1
            for path, title in matches.items():
                print(f"  {counter}. Asset Data: {title}")
                print(f"     File Reference: {path}")
                counter += 1
            print(f"[+] Total matching strategic sources found: {len(matches)}\n")

if __name__ == '__main__':
    main()
