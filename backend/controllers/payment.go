package controllers

import (
    "net/http"
    "github.com/gin-gonic/gin"
    "github.com/google/uuid"
)

type Payment struct {
    ID          string  `json:"id"`
    UserID      string  `json:"user_id"`
    Amount      float64 `json:"amount"`
    Status      string  `json:"status"`
    Description string  `json:"description"`
    Date        string  `json:"date"`
}

var payments = []Payment{}

func GetPayments(c *gin.Context) {
    c.JSON(http.StatusOK, payments)
}

func AddPayment(c *gin.Context) {
    var input Payment
    if err := c.ShouldBindJSON(&input); err != nil {
        c.JSON(http.StatusBadRequest, gin.H{"error": err.Error()})
        return
    }
    input.ID = uuid.New().String()
    payments = append(payments, input)
    c.JSON(http.StatusOK, gin.H{"message": "Payment recorded", "payment": input})
}
