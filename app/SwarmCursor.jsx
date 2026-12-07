'use client';

const SwarmCursor = ({ className = '', style, ...rest }) => (
  <div className={`swarm-cursor${className ? ` ${className}` : ''}`} style={style} {...rest} />
);

export default SwarmCursor;

