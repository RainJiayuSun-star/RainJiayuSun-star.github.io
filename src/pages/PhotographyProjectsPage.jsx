import React from "react";
import { Container, Row, Col } from "react-bootstrap";
import "../style/HomePageStyle.css";

export default function PhotographyProjectsPage() {
    return (
        <Container
            fluid
            style={{
                display: "flex",
                flexDirection: "column",
                alignItems: "center",
                padding: "5px",
                boxSizing: "border-box"
            }}
        >
            <Row style={{ width: "100%", maxWidth: "1200px" }}>
                <Col>
                    <h1 style={{ marginTop: "5rem" }}>Photography</h1>
                    <hr className="my-custom-hr" />
                    <p>This photography showcase page is under construction.</p>
                </Col>
            </Row>
        </Container>
    );
}
