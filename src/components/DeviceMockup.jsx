export default function DeviceMockup({
  src,
  alt,
  label,
  tilt = '',
  className = '',
  showLabel = true,
}) {
  return (
    <div className={`device ${tilt} ${className}`.trim()}>
      <div className="device__frame">
        <div className="device__screen">
          <img src={src} alt={alt} loading="lazy" />
        </div>
      </div>
      {showLabel && label ? (
        <span className="device__label">{label}</span>
      ) : null}
    </div>
  );
}
