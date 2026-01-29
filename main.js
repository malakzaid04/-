$("#helpForm").on("submit", function (e) {
  e.preventDefault();

  const request = {
    name: this[0].value,
    id: this[1].value,
    phone: this[2].value,
    displacementCount: this[3].value,
    originalHome: this[4].value,
    currentLocation: this[5].value,
    houseStatus: this[6].value,
    aidType: this[7].value
  };

  let requests = JSON.parse(localStorage.getItem("aidRequests")) || [];
  requests.push(request);
  localStorage.setItem("aidRequests", JSON.stringify(requests));

  $("#msg")
    .removeClass("d-none")
    .text("تم إرسال طلب المساعدة بنجاح ✔");

  this.reset();
});
