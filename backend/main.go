package main

import (
    "fmt"
    "backend/routes"
)

func main() {
    r := routes.SetupRouter()
    fmt.Println("Starting server at http://localhost:8080")
    err := r.Run(":8080") // start server
    if err != nil {
        fmt.Println("Error starting server:", err)
    }
}
