//no canvas needed
function setup() {
  noCanvas();
  makeButton("Sign in", "signin-slot", () => {
    alert("Sign in is coming soon.");
  });
  makeButton("Plan my route", "plan-slot", () => {
    window.location.href = "profile.html";
  });
}

function makeButton(label, parentId, onClick) {
  const button = createButton(label);
  button.parent(parentId);
  button.addClass("btn");
  button.mousePressed(onClick);
  return button;
}
