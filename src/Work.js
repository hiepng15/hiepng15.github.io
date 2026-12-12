import React, { useEffect, useRef, useState } from 'react';
import { FiArrowUpRight, FiLock, FiMaximize2, FiX, FiZoomIn, FiZoomOut } from 'react-icons/fi';
import { FaGithub } from 'react-icons/fa';
import { NasBenchmark, RocComparison, TouchComparison, JpegComparison, CloakComparison, WindMap } from './projects/Figures';
import './Work.css';

const github = 'https://github.com/hiepng15';
const projects = [
  {
    category: 'AutoML Competition',
    title: 'Budget-Aware Neural Architecture Search',
    highlight: '7th Place · NAS Unseen-Data Competition 2026',
    description: 'This project explores how to select a neural network architecture for an image classification task when the dataset and hardware are unknown in advance. Each task comes with a fixed time budget. The central challenge is deciding how much of that time to spend exploring different architectures and how much to reserve for training the final model.',
    tags: ['AutoML', 'NAS', 'Deep Learning', 'Image Classification'],
    repository: 'budget-aware-unseen-nas',
    figureTitle: 'Public benchmark',
    Graphic: NasBenchmark,
  },
  {
    category: 'Research Project',
    title: 'Cross-Sensor Tactile Image Generation',
    description: 'Two tactile sensors can produce very different images of the same physical contact. This project explores whether a DIGIT image can be translated into the corresponding GelSight Mini image, even for objects the model has never encountered. The broader goal is to help robotics researchers reuse tactile data across sensor designs without having to repeat every physical experiment.',
    tags: ['GenAI', 'Diffusion Models', 'Image-to-Image Translation', 'Tactile Sensing'],
    availability: 'Source code is not yet publicly available.',
    figureTitle: 'Validation example',
    Graphic: TouchComparison,
  },
  {
    category: 'Bachelor’s Thesis',
    title: 'Acoustic Emission-Based Wire Break Detection',
    description: 'This bachelor’s thesis investigates whether acoustic emissions can reveal wire breaks hidden inside prestressed concrete bridges. A wire break produces a brief signal that can be difficult to distinguish from the noise of passing vehicles. The study examines how traffic noise affects detection reliability, with the goal of identifying internal damage early while bridges remain in service.',
    tags: ['Signal Processing', 'Feature Extraction', 'Anomaly Detection', 'One-Class Classification'],
    repository: 'acoustic-emission-wire-break-detection',
    figureTitle: 'ROC curves · MFCC + LOF',
    Graphic: RocComparison,
  },
  {
    category: 'Image Processing',
    title: 'Fast JPEG',
    description: 'Fast JPEG is a custom image encoder and decoder that explores the trade-off between file size and visual quality. The project follows a photograph through compression and reconstruction. A side-by-side comparison of the original and reconstructed images shows how well fine details survive compression, from individual strands of fur to subtle changes in color.',
    tags: ['Image Compression', 'DCT', 'Quantization', 'Entropy Coding'],
    repository: 'fast-jpeg',
    figureTitle: 'JPEG compression',
    Graphic: JpegComparison,
  },
  {
    category: 'Computer Vision Project',
    title: 'Real-Time Invisible Cloak',
    description: 'Real-Time Invisible Cloak recreates the illusion of invisibility using a standard webcam and a piece of colored fabric. When someone holds the cloth in front of the camera, the background appears to show through it. The project explores how to keep that illusion convincing as the fabric moves and folds in live video.',
    tags: ['Computer Vision', 'Color Segmentation', 'Mathematical Morphology', 'Image Compositing'],
    repository: 'real-time-invisible-cloak',
    figureTitle: 'Film inspiration',
    caption: <em>Inspired by the Invisibility Cloak from the Harry Potter series.</em>,
    Graphic: CloakComparison,
  },
  {
    category: 'Research Project',
    title: 'Wind Power Mapping',
    description: 'Wind Power Mapping is a geographic information system designed to identify potential sites for wind farms across Germany. It uses algorithms based on geological calculations to assess local site conditions. The resulting map brings these assessments together with spatial planning data and regulatory constraints, helping planners compare locations and identify areas that warrant a more detailed feasibility study.',
    tags: ['GIS', 'Geological Analysis', 'Site Selection'],
    availability: 'Source code is confidential.',
    figureTitle: 'Wind farm planning in Germany',
    caption: 'This map has been modified to protect confidential data.',
    Graphic: WindMap,
  },
];

function ProjectFigure({ project, enlarged = false, children }) {
  const { Graphic, caption, figureTitle } = project;
  return (
    <figure className="project-figure">
      <div className="figure-heading">
        {figureTitle}
        {children}
      </div>
      <div className="figure-viewport">
        <div className="figure-graphic"><Graphic enlarged={enlarged} /></div>
      </div>
      {caption && <figcaption>{caption}</figcaption>}
    </figure>
  );
}

function ProjectPreview({ project, onClose }) {
  const dialog = useRef(null);
  const [zoomed, setZoomed] = useState(false);

  useEffect(() => {
    dialog.current.showModal();
  }, []);

  return (
    <dialog ref={dialog} className="project-preview" data-zoomed={zoomed} aria-label={project.title}
      onClose={onClose} onClick={event => {
        if (event.target === event.currentTarget) dialog.current.close();
      }}>
      <ProjectFigure project={project} enlarged>
        <div className="preview-actions">
          <button type="button" aria-label={zoomed ? 'Zoom out' : 'Zoom in'}
            onClick={() => setZoomed(!zoomed)}>
            {zoomed ? <FiZoomOut aria-hidden="true" /> : <FiZoomIn aria-hidden="true" />}
          </button>
          <button type="button" aria-label="Close preview" onClick={() => dialog.current.close()}>
            <FiX aria-hidden="true" />
          </button>
        </div>
      </ProjectFigure>
    </dialog>
  );
}

function Work() {
  const [preview, setPreview] = useState(null);

  return (
    <section id="work" aria-labelledby="projects-heading">
      <h2 className="section-heading" id="projects-heading"><span>03.</span>Selected Projects</h2>
      <div className="projects-container">
        {projects.map(project => (
          <article className="project-card" key={project.title}>
            <div className="project-content">
              <p className="project-overline">{project.category}</p>
              <h3 className="project-title">{project.title}</h3>
              {project.highlight && <p className="project-highlight">{project.highlight}</p>}
              <p className="project-description">{project.description}</p>
              <ul className="project-tags">
                {project.tags.map(tag => <li key={tag}>{tag}</li>)}
              </ul>
              {project.repository ? (
                <a className="project-source" href={`${github}/${project.repository}`}
                  target="_blank" rel="noopener noreferrer" aria-label={`View ${project.title} on GitHub`}>
                  <FaGithub aria-hidden="true" /> View on GitHub <FiArrowUpRight aria-hidden="true" />
                </a>
              ) : (
                <p className="project-availability"><FiLock aria-hidden="true" />{project.availability}</p>
              )}
            </div>
            <ProjectFigure project={project}>
              <button type="button" className="figure-expand" aria-label={`Enlarge ${project.title}`}
                aria-haspopup="dialog" onClick={() => setPreview(project)}>
                <FiMaximize2 aria-hidden="true" />
              </button>
            </ProjectFigure>
          </article>
        ))}
      </div>
      <div className="projects-all">
        <a href={`${github}?tab=repositories`} target="_blank" rel="noopener noreferrer">
          View all projects on GitHub <FiArrowUpRight aria-hidden="true" />
        </a>
      </div>
      {preview && <ProjectPreview project={preview} onClose={() => setPreview(null)} />}
    </section>
  );
}

export default Work;
