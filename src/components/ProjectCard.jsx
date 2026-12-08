import withLogger from '../hoc/withLogger.jsx';
const ProjectCard = ({ t, d, done, ...rest }) => {
  let badge;
  if (done) badge = <small>✓ Completed</small>;
  else badge = <small>⏳ Ongoing</small>;
  return (
    <div className="panel" style={{ borderColor: done ? 'var(--b)' : 'var(--a)' }} {...rest}>
      <h4>{t}</h4><p>{d}</p>{badge}
    </div>
  );
};
export default withLogger(ProjectCard, 'ProjectCard');
