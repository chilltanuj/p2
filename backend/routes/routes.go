package routes

import (
    "github.com/gin-gonic/gin"
    "backend/controllers" // import your controllers
)

func SetupRouter() *gin.Engine {
    r := gin.Default()

    // Home route
    r.GET("/", func(c *gin.Context) {
        c.JSON(200, gin.H{"message": "Osto Billing Backend Running"})
    })

    // Auth
    r.POST("/api/login", controllers.Login)
    r.POST("/api/register", controllers.Register)

    // Billing
    r.GET("/api/subscriptions", controllers.GetSubscriptions)
    r.POST("/api/subscriptions", controllers.AddSubscription)

    // Payments
    r.GET("/api/payments", controllers.GetPayments)
    r.POST("/api/payments", controllers.AddPayment)
    r.PUT("/api/payments/pay/:id", controllers.PayPayment)

    // PDF download
    r.GET("/api/payments/download", controllers.DownloadPaymentsPDF)

    return r
}
