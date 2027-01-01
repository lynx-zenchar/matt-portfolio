export default function ProjectImage({ project, className }) {
  if (!project.image) return null
  const alt = project.featured?.alt || project.alt || project.title

  if (Array.isArray(project.image)) {
    return (
      <div className="phone-screens" role="img" aria-label={alt}>
        {project.image.map(src => (
          <img key={src} src={src} alt="" loading="lazy" />
        ))}
      </div>
    )
  }

  return <img className={className} src={project.image} alt={alt} loading="lazy" />
}
