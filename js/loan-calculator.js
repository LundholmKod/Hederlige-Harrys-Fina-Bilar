// Beräknar lånekostnaden med kontantinsats,
// restvärde och 15 % ränta.

function calculateLoan(carPrice) {

    // Hämtar kalkylatorns fält.
    const amountInput = document.getElementById("loan-amount");
    const interestInput = document.getElementById("loan-interest");
    const yearsInput = document.getElementById("loan-years");
    const downPaymentInput = document.getElementById("loan-down-payment");
    const residualInput = document.getElementById("loan-residual");

    const downPaymentResult = document.getElementById("down-payment-result");
    const residualResult = document.getElementById("residual-result");
    const result = document.getElementById("loan-result");

    // Formaterar belopp enligt svensk standard.
    function formatCurrency(amount) {
        return amount.toLocaleString("sv-SE", {
            maximumFractionDigits: 0
        }) + " kr";
    }

    // Beräknar månadskostnaden.
    function calculateMonthlyPayment() {

        const interest = interestInput.valueAsNumber;
        const years = yearsInput.valueAsNumber;
        const downPaymentPercent = downPaymentInput.valueAsNumber;
        const residualPercent = residualInput.valueAsNumber;

        // Kontrollerar att värdena är giltiga.
        if (!Number.isInteger(years) || years < 1 || years > 10) {
            result.textContent = "Ange ett heltal mellan 1 och 10 år.";
            return;
        }

        if (!Number.isFinite(downPaymentPercent) ||
            downPaymentPercent < 0 || downPaymentPercent > 50) {
            result.textContent = "Ange en kontantinsats mellan 0 och 50 %.";
            return;
        }

        if (!Number.isFinite(residualPercent) ||
            residualPercent < 0 || residualPercent > 60) {
            result.textContent = "Ange ett restvärde mellan 0 och 60 %.";
            return;
        }

        // Beräknar kontantinsatsen i kronor.
        const downPayment = carPrice * downPaymentPercent / 100;

        // Beräknar lånebeloppet.
        const amount = carPrice - downPayment;

        // Beräknar restvärdet i kronor.
        const residual = carPrice * residualPercent / 100;

        if (residual > amount) {
            result.textContent = "Restvärdet får inte överstiga lånebeloppet.";
            return;
        }

        // Visar kontantinsats, lånebelopp och restvärde.
        amountInput.value = amount;

        downPaymentResult.textContent =
            formatCurrency(downPayment);

        residualResult.textContent =
            formatCurrency(residual);

        // Beräknar månadsränta och antal månader.
        const monthlyInterest = interest / 100 / 12;
        const months = years * 12;

        let monthlyPayment;

        // Beräknar månadskostnaden med restvärde.
        if (monthlyInterest === 0) {

            monthlyPayment = (amount - residual) / months;

        } else {

            const interestFactor =
                (1 + monthlyInterest) ** months;

            monthlyPayment =
                (amount - residual / interestFactor) *
                monthlyInterest * interestFactor /
                (interestFactor - 1);
        }

        // Visar månadskostnaden.
        result.textContent =
            "Månadskostnad: " + formatCurrency(monthlyPayment);
    }

    // Uppdaterar kalkylatorn när besökaren ändrar ett värde.
    yearsInput.addEventListener("input", calculateMonthlyPayment);

    downPaymentInput.addEventListener("input", calculateMonthlyPayment);

    residualInput.addEventListener("input", calculateMonthlyPayment);

    // Kör beräkningen när sidan öppnas.
    calculateMonthlyPayment();
}