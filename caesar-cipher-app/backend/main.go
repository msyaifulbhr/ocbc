package main

import (
	"encoding/json"
	"fmt"
	"math/rand"
	"net/http"
	"strings"
	"time"
)

// Request/Response structs
type GenerateKeyResponse struct {
	Key string `json:"key"`
}

type EncryptRequest struct {
	Input string `json:"input"`
	Key   string `json:"key"`
}

type EncryptResponse struct {
	Result string `json:"result"`
}

type DecryptRequest struct {
	Encrypted string `json:"encrypted"`
	Key       string `json:"key"`
}

type DecryptResponse struct {
	Result string `json:"result"`
}

// Logic from the image
func generateKey() string {
	rand.NewSource(time.Now().UnixNano())
	alphabet := "abcdefghijklmnopqrstuvwxyz"
	key := strings.Split(alphabet, "")

	rand.Shuffle(len(key), func(i, j int) {
		key[i], key[j] = key[j], key[i]
	})

	return strings.Join(key, "")
}

func encrypt(input, key string) string {
	input = strings.ToLower(input)
	var encrypted strings.Builder

	for _, char := range input {
		if char >= 'a' && char <= 'z' {
			index := char - 'a'
			if index >= 0 && int(index) < len(key) {
				encrypted.WriteByte(key[index])
			} else {
				encrypted.WriteRune(char) // Should not happen if logic is correct
			}
		} else {
			encrypted.WriteRune(char)
		}
	}

	return encrypted.String()
}

func decrypt(encryptedText, key string) string {
	var decrypted strings.Builder

	for _, char := range encryptedText {
		index := strings.IndexRune(key, char)
		if index != -1 {
			decrypted.WriteByte('a' + byte(index))
		} else {
			decrypted.WriteRune(char)
		}
	}

	return decrypted.String()
}

// Handlers
func enableCors(w *http.ResponseWriter) {
	(*w).Header().Set("Access-Control-Allow-Origin", "*")
	(*w).Header().Set("Access-Control-Allow-Methods", "POST, GET, OPTIONS, PUT, DELETE")
	(*w).Header().Set("Access-Control-Allow-Headers", "Accept, Content-Type, Content-Length, Accept-Encoding, X-CSRF-Token, Authorization")
}

func generateKeyHandler(w http.ResponseWriter, r *http.Request) {
	enableCors(&w)
	if r.Method == "OPTIONS" {
		return
	}

	key := generateKey()
	response := GenerateKeyResponse{Key: key}
	w.Header().Set("Content-Type", "application/json")
	json.NewEncoder(w).Encode(response)
}

func encryptHandler(w http.ResponseWriter, r *http.Request) {
	enableCors(&w)
	if r.Method == "OPTIONS" {
		return
	}

	var req EncryptRequest
	if err := json.NewDecoder(r.Body).Decode(&req); err != nil {
		http.Error(w, err.Error(), http.StatusBadRequest)
		return
	}

	result := encrypt(req.Input, req.Key)
	response := EncryptResponse{Result: result}
	w.Header().Set("Content-Type", "application/json")
	json.NewEncoder(w).Encode(response)
}

func decryptHandler(w http.ResponseWriter, r *http.Request) {
	enableCors(&w)
	if r.Method == "OPTIONS" {
		return
	}

	var req DecryptRequest
	if err := json.NewDecoder(r.Body).Decode(&req); err != nil {
		http.Error(w, err.Error(), http.StatusBadRequest)
		return
	}

	result := decrypt(req.Encrypted, req.Key)
	response := DecryptResponse{Result: result}
	w.Header().Set("Content-Type", "application/json")
	json.NewEncoder(w).Encode(response)
}

func main() {
	http.HandleFunc("/generate-key", generateKeyHandler)
	http.HandleFunc("/encrypt", encryptHandler)
	http.HandleFunc("/decrypt", decryptHandler)

	fmt.Println("Server starting on port 8080...")
	if err := http.ListenAndServe(":8080", nil); err != nil {
		fmt.Println("Error starting server:", err)
	}
}
