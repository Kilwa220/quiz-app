const Container = ({ children, className = "", ...props }) => {
  return (
    <div className={`p-3 mx-auto w-full max-w-[970px] ${className}`} {...props}>
      {children}
    </div>
  );
};
export default Container;
