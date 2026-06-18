import os
import string

def clean_token(token):
    """
    Removes punctuation from the beginning and end of a token
    and converts it to lowercase for uniform indexing.
    Maintains clean matching across complex port nomenclature and codes.
    """
    return token.strip(string.punctuation).lower()

def build_index(directory_path):
    """
    Scans the logistics repository containing Latam port operational texts.
    Structure: { 'term': { 'file_path': 'Port Terminal / Vessel Metadata' } }
    """
    inverted_index = {}
    
    # Verify if the target database path exists
    if not os.path.exists(directory_path):
        return inverted_index

    # Walk through the directory and scan for text sources
    for filename in os.listdir(directory_path):
        if filename.endswith('.txt'):
            file_path = os.path.join(directory_path, filename)
            
            try:
                with open(file_path, 'r', encoding='utf-8') as file:
                    # Treat the first line of the document as its descriptive title
                    title = file.readline().strip()
                    
                    # Reset pointer to parse the complete file text
                    file.seek(0)
                    content = file.read()
                    
                    # Tokenize and structure terms inside the index
                    words = content.split()
                    for word in words:
                        cleaned = clean_token(word)
                        if cleaned:
                            if cleaned not in inverted_index:
                                inverted_index[cleaned] = {}
                            
                            # Bind the term to this specific file mapping
                            inverted_index[cleaned][file_path] = title
            except IOError:
                print(f"Error reading file stream at: {file_path}")
                
    return inverted_index
