document.addEventListener('DOMContentLoaded', ()=>{
  let startDate = null;
  let intervalId = null;

  const daysElement = document.getElementById("days");
  const hoursElement = document.getElementById("hours");
  const minutesElement = document.getElementById("minutes");
  const counterDaysElement = document.getElementById("counterDays");
  const counterHoursElement = document.getElementById("counterHours");
  const counterMinutesElement = document.getElementById("counterMinutes");
  const startDateInput = document.getElementById("startDate");
  const setDateBtn = document.getElementById("setDateBtn");
  const resetBtn = document.getElementById("resetBtn");

  window.addEventListener("load", function() {
      const now = new Date();
      const year = now.getFullYear();
      const month = (now.getMonth() + 1).toString().padStart(2, "0");
      const day = now.getDate().toString().padStart(2, "0");
      const hours = now.getHours().toString().padStart(2, "0");
      const minutes = now.getMinutes().toString().padStart(2, "0");

      startDateInput.value = `${year}-${month}-${day}T${hours}:${minutes}`;

      const savedDate = localStorage.getItem("capsuleStartDate");
      if (savedDate) {
          startDate = new Date(parseInt(savedDate));
          startDateInput.value = formatDateForInput(startDate);
          startCounter();
      }
  });

  function formatDateForInput(date) {
      const year = date.getFullYear();
      const month = (date.getMonth() + 1).toString().padStart(2, "0");
      const day = date.getDate().toString().padStart(2, "0");
      const hours = date.getHours().toString().padStart(2, "0");
      const minutes = date.getMinutes().toString().padStart(2, "0");

      return `${year}-${month}-${day}T${hours}:${minutes}`;
  }

  setDateBtn.addEventListener("click", function() {
      const selectedDate = new Date(startDateInput.value);

      if (isNaN(selectedDate.getTime())) {
          alert("Por favor, selecciona una fecha y hora válidas.");
          return;
      }

      startDate = selectedDate;
      localStorage.setItem("capsuleStartDate", startDate.getTime().toString());

      if (intervalId) {
          clearInterval(intervalId);
      }

      startCounter();
      alert("¡Cápsula del tiempo iniciada! El contador comenzará ahora.");
  });

  resetBtn.addEventListener("click", function() {
      if (confirm("¿Estás seguro de que quieres reiniciar el contador?")) {
          if (intervalId) {
              clearInterval(intervalId);
              intervalId = null;
          }

          startDate = null;
          localStorage.removeItem("capsuleStartDate");

          daysElement.textContent = "0";
          hoursElement.textContent = "0";
          minutesElement.textContent = "0";
          counterDaysElement.textContent = "0 días";
          counterHoursElement.textContent = "0 horas";
          counterMinutesElement.textContent = "0 minutos";

          const now = new Date();
          startDateInput.value = formatDateForInput(now);
      }
  });

  function startCounter() {
      updateCounter();

      intervalId = setInterval(updateCounter, 60000);
  }

  function updateCounter() {
      if (!startDate) return;

      const now = new Date();
      const diff = now - startDate;

      const days = Math.floor(diff / (1000 * 60 * 60 * 24));
      const hours = Math.floor((diff % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60));
      const minutes = Math.floor((diff % (1000 * 60 * 60)) / (1000 * 60));

      daysElement.textContent = days;
      hoursElement.textContent = hours;
      minutesElement.textContent = minutes;
      counterDaysElement.textContent = `${days} días`;
      counterHoursElement.textContent = `${hours} horas`;
      counterMinutesElement.textContent = `${minutes} minutos`;
  }

});
