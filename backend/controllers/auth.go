package controllers

import (
    "net/http"
    "github.com/gin-gonic/gin"
    "github.com/google/uuid"
)

type User struct {
    ID       string `json:"id"`
    Email    string `json:"email"`
    Password string `json:"password"`
}

var users = []User{}

func Register(c *gin.Context) {
    var input User
    if err := c.ShouldBindJSON(&input); err != nil {
        c.JSON(http.StatusBadRequest, gin.H{"error": err.Error()})
        return
    }
    input.ID = uuid.New().String()
    users = append(users, input)
    c.JSON(http.StatusOK, gin.H{"message": "Registration successful", "user_id": input.ID})
}

func Login(c *gin.Context) {
    var input User
    if err := c.ShouldBindJSON(&input); err != nil {
        c.JSON(http.StatusBadRequest, gin.H{"error": err.Error()})
        return
    }
    for _, u := range users {
        if u.Email == input.Email && u.Password == input.Password {
            c.JSON(http.StatusOK, gin.H{"message": "Login successful", "user_id": u.ID})
            return
        }
    }
    c.JSON(http.StatusUnauthorized, gin.H{"message": "Invalid credentials"})
}
