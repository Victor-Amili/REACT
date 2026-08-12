import React from 'react';

function Header() {
    return (
        <header style={styles.header}>
            <a href="#" style={styles.link}>Home</a>
            <a href="#" style={styles.link}>About</a>
            <a href="#" style={styles.link}>Info</a>
            <a href="#" style={styles.link}>Contact</a>
        </header>
    );
}

const styles = {
    header: {
        position: "absolute",
        top: 0,
        left: 0,
        width: "100vw",
        backgroundColor: "red",
        color: "white",
        padding: "20px",
        display: "flex",
        justifyContent: "space-around",
        boxSizing: "border-box"
       
    },
    link: {
        color: "white",
        textDecoration: "none"
        
    }
};

export default Header;