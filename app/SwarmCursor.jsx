'use client';

import './SwarmCursor.css';

const SwarmCursor = ({ className = '', style, children, ...rest }) => (
  <div className={`swarm-cursor${className ? ` ${className}` : ''}`} style={style} {...rest}>
    <span className="swarm-cursor-glow" aria-hidden="true" />
    <span className="swarm-cursor-drift swarm-cursor-drift-one" aria-hidden="true" />
    <span className="swarm-cursor-drift swarm-cursor-drift-two" aria-hidden="true" />
    {children ? <div className="swarm-cursor-content">{children}</div> : null}
  </div>
);

export default SwarmCursor;

