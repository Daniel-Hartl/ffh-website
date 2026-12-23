function loadStreetView() {
    let frame = document.createElement("iframe");
    frame.src = "https://www.firemanager.de/portal/kalender/UuUxZoEKaK";
    frame.classList = "fm-embed";
    document.getElementById("placeholder").replaceWith(frame);

}

document.addEventListener('DOMContentLoaded', loadAppointmentsTable);

function setupAppointmentFilters() {
    const filters = document.querySelectorAll('input[name="appointmentFilter"]');
    filters.forEach(filter => filter.addEventListener('change', () => {
        const value = document.querySelector('input[name="appointmentFilter"]:checked')?.value || 'Alle';
        filterAppointments(value);
    }));
}
