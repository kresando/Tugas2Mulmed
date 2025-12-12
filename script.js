// JavaScript untuk handling form
document.getElementById('registrationForm').addEventListener('submit', function(e) {
    e.preventDefault();
    
    // Ambil nilai dari form
    const nama = document.getElementById('nama').value;
    const email = document.getElementById('email').value;
    const password = document.getElementById('password').value;
    const jenisKelamin = document.getElementById('jenisKelamin').value;
    
    // Tampilkan data di console (atau bisa diproses sesuai kebutuhan)
    console.log('Data Form:');
    console.log('Nama:', nama);
    console.log('Email:', email);
    console.log('Password:', password);
    console.log('Jenis Kelamin:', jenisKelamin);
    
    // Contoh: tampilkan alert
    alert('Form berhasil disubmit!\n\nNama: ' + nama + '\nEmail: ' + email + '\nJenis Kelamin: ' + jenisKelamin);
});
