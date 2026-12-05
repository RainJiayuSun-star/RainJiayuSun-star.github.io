import react, {useState} from 'react'
import { Row, Col, Card} from 'react-bootstrap'
import myProjects from '../data/myProjects.json';
import '../style/hoverEffects.css';
import '../style/CSProjects.css';

function CSProjects() {
    const [projects, setProjects] = useState(myProjects);
    const [expandedIndex, setExpandedIndex] = useState(null);

    const handleCardClick = (index, e) => {
        // Don't expand if clicking on links
        if (e.target.tagName === 'A' || e.target.closest('a')) {
            return;
        }
        setExpandedIndex(expandedIndex === index ? null : index);
    };

    // Convert Google Slides link to embeddable format
    const getGoogleSlidesEmbedUrl = (url) => {
        if (!url) return null;
        // Extract presentation ID from various Google Slides URL formats
        const match = url.match(/\/d\/([a-zA-Z0-9-_]+)/);
        if (match && match[1]) {
            return `https://docs.google.com/presentation/d/${match[1]}/preview`;
        }
        return null;
    };

    return (
        <>
        {
            projects.map((project, i) => {
                const isExpanded = expandedIndex === i;
                const hasExpandedContent = (project.description && project.description.trim() !== '') ||
                                         (project['slide-overview'] && project['slide-overview'].trim() !== '') ||
                                         (project['slide-link'] && project['slide-link'].trim() !== '')

                return (
                    <Row key={i}>
                        <Card 
                            className={`shadow-colored ${isExpanded ? 'expanded' : ''} ${hasExpandedContent ? 'expandable' : ''}`}
                            onClick={(e) => hasExpandedContent && handleCardClick(i, e)}
                            style={{ cursor: hasExpandedContent ? 'pointer' : 'default' }}
                        >
                            <Row>
                                <Col md={9}>
                                    {project['source-link'] && project['source-link'].trim() !== '' ? (
                                        <a href={project['source-link']} target='_blank' rel="noopener noreferrer" className='companyLinkcss'>
                                            <h3><strong>{project.title}</strong></h3>
                                        </a>
                                    ) : (
                                        <h3 className='titlecss'><strong>{project.title}</strong></h3>
                                    )}
                                    {project['sub-title'] && project['sub-title'].trim() !== '' && (
                                        <h5>{project['sub-title']}</h5>
                                    )}
                                    {project['web-page'] && project['web-page'].trim() !== '' && (
                                        <a href={project['web-page']} target='_blank' rel="noopener noreferrer">Website</a>
                                    )}
                                    
                                    {project.overview && project.overview.trim() !== '' && (
                                        <p>{project.overview}</p>
                                    )}

                                    {/* Expanded content */}
                                    {isExpanded && (
                                        <div className="expanded-content">
                                            {project.description && project.description.trim() !== '' && (
                                                <div className="expanded-section">
                                                    <h5><strong>Detailed Description</strong></h5>
                                                    <p>{project.description}</p>
                                                </div>
                                            )}
                                            {project['slide-overview'] && project['slide-overview'].trim() !== '' && (
                                                <div className="expanded-section">
                                                    <h5><strong>Slide Overview</strong></h5>
                                                    <p>{project['slide-overview']}</p>
                                                    <a href={project['slide-link']} target='_blank' rel="noopener noreferrer" style={{ display: 'block', marginBottom: '1rem' }}>
                                                        View Full Presentation
                                                    </a>
                                                    {getGoogleSlidesEmbedUrl(project['slide-link']) && (
                                                        <div className="slides-preview">
                                                            <iframe
                                                                src={getGoogleSlidesEmbedUrl(project['slide-link'])}
                                                                width="100%"
                                                                height="450"
                                                                frameBorder="0"
                                                                allowFullScreen
                                                                title={`${project.title} - Slides Preview`}
                                                                style={{
                                                                    border: '1px solid rgba(45, 95, 133, 0.2)',
                                                                    borderRadius: '0.5rem',
                                                                    marginTop: '0.5rem'
                                                                }}
                                                            ></iframe>
                                                        </div>
                                                    )}
                                                </div>
                                            )}
                                        </div>
                                    )}

                                    {hasExpandedContent && (
                                        <div className="expand-indicator">
                                            {isExpanded ? '▼ Less' : '▶ More'}
                                        </div>
                                    )}
                                </Col>
                            </Row>
                        </Card>
                    </Row>
                );
            })
        }
        </>
    )
}

export default CSProjects;