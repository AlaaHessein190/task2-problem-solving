//إدخال القيم الثلاث باستخدام prompt()
let production = Number(prompt("ادخال قيمة الانتاجيه : "));
let committed = Number(prompt("ادخال قيمة الالتزام : "));
let teamwork = Number(prompt(" ادخال درجة روح التعاون: "));

//احسب متوسط الاداء 
let average = ((production + committed + teamwork)/3);

//تحديد التقييم العام حسب المتوسط
let evaluation = "";
if (production < 50 || committed < 50 || teamwork < 50) {
  evaluation = "راسب بسبب ضعفه في أحد الجوانب ";
}
else if(average >= 90) {
    evaluation = "ممتاز جدا";
}else if (average >= 75){
    evaluation = "جيد جدا";
}else if (average >= 60){
    evaluation = "مقبول";
}else if (average <= 50){
    evaluation = "ضعيف";
}else {
    evaluation = "راسب";
}

//عرض النتائج في صفحة الويب
document.write(`
    <div class="box">
    <h2>تقييم اداء الموظف</h2>
    <hr>
    <p>production: <strong>${production}</strong></p>
    <p>committed: <strong>${committed}</strong></p>
    <p>teamwork: <strong>${teamwork}</strong></p>
    <hr>
    <p>average: <strong>${average.toFixed(2)}</strong></p>
    <p class="evaluation" style="${evaluation}"> evaluation: ${evaluation}</p>
    </div>
`);