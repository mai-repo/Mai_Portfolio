

class Navbar extends HTMLElement {
    constructor() {
        super();
        this.attachShadow({ mode: 'open' });
        
        fetch('navbar.html')
            .then(response => response.text())
            .then(html => {
                this.shadowRoot.innerHTML = html;
            })
            .catch(error => {
                console.error('Error loading navbar:', error);
            });
    }
}

customElements.define('navbar-component', Navbar);