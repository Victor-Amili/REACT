import React from 'react'

function Footer() {
    return (
        <>
            <p style={styles.footer}>
                ©  Copyright 2026 amili ltt TM
            </p>
        </>
    )
}

const styles = {
    footer: {
        position: "relatives",
        bottom: 0,
        left: 0,
        width: "100vw",
        display: "flex",
        justifyContent: "center",
        alignItems: "flex-end",
        backgroundColor: "white",
        color: "black"

    }
}

export default Footer