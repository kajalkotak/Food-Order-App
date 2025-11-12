//Button.js

function Button(props) {
  return (
    <button
      onClick={props.onClick}
      className={`bg-white text-blue-500 px-4 py-2 rounded-lg font-semibold ${props.className}`}
    >
      {props.children}
    </button>
  );
}

export default Button;
