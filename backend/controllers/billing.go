package controllers

import (
    "net/http"
    "github.com/gin-gonic/gin"
    "github.com/google/uuid"
)

type Subscription struct {
    ID          string `json:"id"`
    UserID      string `json:"user_id"`
    Module      string `json:"module"`
    Status      string `json:"status"`
    NextBilling string `json:"next_billing"`
    Plan        string `json:"plan"`
}

var subscriptions = []Subscription{}

func GetSubscriptions(c *gin.Context) {
    c.JSON(http.StatusOK, subscriptions)
}

func AddSubscription(c *gin.Context) {
    var input Subscription
    if err := c.ShouldBindJSON(&input); err != nil {
        c.JSON(http.StatusBadRequest, gin.H{"error": err.Error()})
        return
    }
    input.ID = uuid.New().String()
    subscriptions = append(subscriptions, input)
    c.JSON(http.StatusOK, gin.H{"message": "Subscription added", "subscription": input})
}
