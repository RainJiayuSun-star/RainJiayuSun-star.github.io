import react, {useState} from 'react'
import { Row, Col, Card} from 'react-bootstrap'
import myProjects from '../data/myProjects.json';
import '../style/hoverEffects.css';

function CSProjects() {
    const [projects, setProjects] = useState(myProjects);

    return (
        <>
        {
            projects.map((project, i) => (
                <Row key={i}>
                    <Card className='shadow-colored'>
                        <Row>
                            <Col md={9}>
                                <a href={project['source-link']} target='_blank' rel="noopener noreferrer" className='companyLinkcss'>
                                <h3><strong>{project.title}</strong></h3>                            
                                </a>
                                <h5>{[project['sub-title']]}</h5>
                                <a href={project['web-page']}>Website</a>
                                {/* todo: if a field is blank, don't show */}
                                <p>{project.description}</p>
                                {/* todo: make the card somehow expandable (expand/collapse). If the user click on it, it expand and show information more in detail. */}
                                
                            </Col>
                        </Row>
                    </Card>
                </Row>
            ))
        }
        </>
    )
}

export default CSProjects;