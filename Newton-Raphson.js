function newtonRaphson() {
    const exprStr = document.getElementById("functionInput").value;
    let x = parseFloat(document.getElementById("x0").value);
    const tol = parseFloat(document.getElementById("tolerance").value);
    const maxIter = 100;

    try {
        // สร้างฟังก์ชัน f(x) และ f'(x)
        const expr = math.parse(exprStr);
        const f = expr.compile();

        const derivative = math.derivative(expr, 'x');
        const df = derivative.compile();

        let resultText = `อนุพันธ์ f'(x) = ${derivative.toString()}\n\n`;
        let iteration = 0;

        while (iteration < maxIter) {
            const fx = f.evaluate({ x: x });
            const dfx = df.evaluate({ x: x });

            if (dfx === 0) {
                resultText += `⚠️ อนุพันธ์เป็นศูนย์ที่ x = ${x} หยุดการคำนวณ\n`;
                break;
            }

            const x1 = x - fx / dfx;
            const error = Math.abs(x1 - x);

            resultText += `รอบที่ ${iteration + 1}: x = ${x1}, ค่าคลาดเคลื่อน = ${error}\n`;

            if (error < tol) {
                resultText += `\n✅ ค่ารากประมาณ: ${x1}`;
                break;
            }

            x = x1;
            iteration++;
        }

        if (iteration === maxIter) {
            resultText += "\n❌ ถึงจำนวนรอบสูงสุดแล้วยังไม่ลู่เข้า";
        }

        document.getElementById("result").innerText = resultText;

    } catch (error) {
        document.getElementById("result").innerText = "เกิดข้อผิดพลาด: " + error.message;
    }
}
