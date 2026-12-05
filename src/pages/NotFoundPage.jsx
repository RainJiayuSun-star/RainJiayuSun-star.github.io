import { Link } from "react-router-dom";
import { Container, Row, Col } from "react-bootstrap";
import "../style/HomePageStyle.css";

export default function NotFoundPage() {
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
                    <h1 style={{ marginTop: "5rem" }}>That's a 404.</h1>
                    <hr className="my-custom-hr" />
                    <p>Uh oh, looks like you've taken a wrong turn!</p>
                    <p>
                        <Link to="/">Back to safety.</Link>
                    </p>
                </Col>
            </Row>
        </Container>
    );
}
