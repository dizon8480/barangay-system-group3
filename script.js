document.getElementById('requestForm').addEventListener('submit', async function(e) {
    e.preventDefault();
    const form = e.target;
    const formData = new FormData(form);

    // 1. Send to your email via Formspree
    fetch(form.action, {
        method: 'POST',
        body: formData,
        headers: { 'Accept': 'application/json' }
    });

    // 2. Still save locally so the user sees it in their table
    const newEntry = {
        id: Math.floor(1000 + Math.random() * 9000),
        barangay: document.getElementById('formBarangay').value,
        name: document.getElementById('resName').value,
        service: document.getElementById('resService').value,
        status: 'Pending'
    };
    
    requests.unshift(newEntry);
    localStorage.setItem('brgy_data', JSON.stringify(requests));
    updateUI();
    closeModal();
    form.reset();
    alert("Application submitted! We will contact you soon.");
});