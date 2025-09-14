package controllers

import (
    "fmt"
    "strconv"
    "time"

    "github.com/gin-gonic/gin"
    "github.com/jung-kurt/gofpdf"
)

type Payment struct {
    ID     int    `json:"id"`
    Module string `json:"module"`
    Amount string `json:"amount"`
    Status string `json:"status"`
    Date   string `json:"date"`
}

var payments = []Payment{}

// Get all payments
func GetPayments(c *gin.Context) {
    c.JSON(200, payments)
}

// Add a new payment
func AddPayment(c *gin.Context) {
    var newPayment Payment
    if err := c.ShouldBindJSON(&newPayment); err != nil {
        c.JSON(400, gin.H{"error": err.Error()})
        return
    }
    newPayment.ID = len(payments) + 1
    if newPayment.Status == "" {
        newPayment.Status = "Pending"
    }
    if newPayment.Date == "" {
        newPayment.Date = time.Now().Format("2006-01-02")
    }
    payments = append(payments, newPayment)
    c.JSON(200, newPayment)
}

// Mark a payment as Paid
func PayPayment(c *gin.Context) {
    idParam := c.Param("id")
    for i, p := range payments {
        if strconv.Itoa(p.ID) == idParam {
            payments[i].Status = "Paid"
            c.JSON(200, payments[i])
            return
        }
    }
    c.JSON(404, gin.H{"error": "Payment not found"})
}

// Download Payments PDF
func DownloadPaymentsPDF(c *gin.Context) {
    if len(payments) == 0 {
        c.JSON(404, gin.H{"error": "No payments found"})
        return
    }

    pdf := gofpdf.New("P", "mm", "A4", "")
    pdf.AddPage()
    pdf.SetFont("Arial", "B", 16)
    pdf.Cell(0, 10, "Osto Billing - Payments")
    pdf.Ln(12)

    pdf.SetFont("Arial", "B", 12)
    pdf.Cell(10, 10, "ID")
    pdf.Cell(50, 10, "Module")
    pdf.Cell(30, 10, "Amount")
    pdf.Cell(30, 10, "Status")
    pdf.Cell(30, 10, "Date")
    pdf.Ln(10)

    pdf.SetFont("Arial", "", 12)
    for _, p := range payments {
        pdf.Cell(10, 10, strconv.Itoa(p.ID))
        pdf.Cell(50, 10, p.Module)
        pdf.Cell(30, 10, p.Amount)
        pdf.Cell(30, 10, p.Status)
        pdf.Cell(30, 10, p.Date)
        pdf.Ln(10)
    }

    c.Header("Content-Type", "application/pdf")
    c.Header("Content-Disposition", "attachment; filename=payments.pdf")
    err := pdf.Output(c.Writer)
    if err != nil {
        fmt.Println("Error generating PDF:", err)
    }
}
