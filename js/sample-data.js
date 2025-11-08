/**
 * Sample Data - Optional
 * Uncomment this script in index.html to populate with sample data
 */

function loadSampleData() {
    // Check if there's already data
    if (Storage.getCount() > 0) {
        console.log('LocalStorage já contém dados. Dados de exemplo não foram carregados.');
        return;
    }

    const today = new Date();
    const dateStr = `${today.getFullYear()}-${String(today.getMonth() + 1).padStart(2, '0')}-${String(today.getDate()).padStart(2, '0')}`;

    const sampleAppointments = [
        {
            tutorName: 'Fernanda Costa',
            petName: 'Thor',
            phone: '(11) 9 8765-4321',
            service: 'Vacinação',
            date: dateStr,
            time: '09:00'
        },
        {
            tutorName: 'João Souza',
            petName: 'Mel',
            phone: '(11) 9 7654-3210',
            service: 'Corte de Unhas',
            date: dateStr,
            time: '13:00'
        },
        {
            tutorName: 'Pedro Martins',
            petName: 'Bella',
            phone: '(11) 9 6543-2109',
            service: 'Aplicação de Anti-pulgas',
            date: dateStr,
            time: '14:00'
        },
        {
            tutorName: 'Juliana Rocha',
            petName: 'Simba',
            phone: '(11) 9 5432-1098',
            service: 'Tosa Higiênica',
            date: dateStr,
            time: '15:00'
        },
        {
            tutorName: 'Carlos Lima',
            petName: 'Rex',
            phone: '(11) 9 4321-0987',
            service: 'Banho e Tosa',
            date: dateStr,
            time: '18:00'
        }
    ];

    sampleAppointments.forEach(apt => {
        Storage.saveAppointment(apt);
    });

    console.log('Dados de exemplo carregados com sucesso!');
    
    // Refresh the page to show the data
    if (window.App) {
        App.renderAppointments();
    }
}

// Auto-load sample data if this script is included
// Comment out the line below if you don't want auto-load
// loadSampleData();

