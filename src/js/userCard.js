// userCard.js


export function createUserCard(user) {
    // Bepaal de badge-stijl op basis van meerderjarigheid
    const badgeText = user.isAdult() ? 'Meerderjarig' : 'Minderjarig';
    const badgeClass = user.isAdult() ? 'bg-success' : 'bg-warning text-dark';

    return `
    <li class="list-group-item d-flex justify-content-between align-items-center">
      <span>${user.getLabel()}</span>
      <span class="badge ${badgeClass} rounded-pill">${badgeText}</span>
    </li>
  `;
}