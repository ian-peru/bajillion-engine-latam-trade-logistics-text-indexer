from indexer import clean_token

def search(query, index):
    """
    Executes deep cross-reference searches across multiple port variables.
    Filters operational documentation using strict intersection mechanics.
    """
    raw_terms = query.split()
    search_terms = [clean_token(term) for term in raw_terms if clean_token(term)]
    
    if not search_terms:
        return {}
        
    # Isolate the primary search term to seed the initial result set
    first_term = search_terms[0]
    if first_term not in index:
        return {}
        
    results = dict(index[first_term])
    
    # Intersect existing matches with remaining terms iteratively
    for term in search_terms[1:]:
        if term not in index:
            return {} # One of the terms doesn't exist anywhere, so intersection is empty
            
        current_term_docs = index[term]
        # Enforce intersection boundary conditions
        results = {path: title for path, title in results.items() if path in current_term_docs}
        
        if not results:
            break
            
    return results
