const main = document.getElementById("main");
const input = document.querySelector("#novo-item");
const form = document.querySelector("#form-item");
const button = document.querySelector("#envia-produto");
const containerItems = document.querySelector(".container-items");
const iconTrash = `
<svg width="16" height="17" viewBox="0 0 16 17" fill="none" xmlns="http://www.w3.org/2000/svg">
  <path
		d="M13 4.16669L12.5869 10.8501C12.4813 12.5576 12.4285 13.4114 12.0005 14.0253C11.7889 14.3288 11.5165 14.5849 11.2005 14.7774C10.5614 15.1667 9.706 15.1667 7.99513 15.1667C6.28208 15.1667 5.42553 15.1667 4.78603 14.7766C4.46987 14.5838 4.19733 14.3272 3.98579 14.0232C3.55792 13.4084 3.5063 12.5534 3.40307 10.8435L3 4.16669"
		stroke="#6B6671" stroke-linecap="round" />
	<path
		d="M2 4.16665H14M10.7038 4.16665L10.2487 3.2278C9.9464 2.60415 9.7952 2.29233 9.53447 2.09785C9.47667 2.05471 9.4154 2.01634 9.35133 1.98311C9.0626 1.83331 8.71607 1.83331 8.023 1.83331C7.31253 1.83331 6.95733 1.83331 6.66379 1.98939C6.59873 2.02399 6.53665 2.06391 6.47819 2.10876C6.21443 2.31111 6.06709 2.63435 5.77241 3.28082L5.36861 4.16665"
		stroke="#6B6671" stroke-linecap="round" />
	<path d="M6.33337 11.5V7.5" stroke="#6B6671" stroke-linecap="round" />
	<path d="M9.66663 11.5V7.5" stroke="#6B6671" stroke-linecap="round" />
</svg>
`;
const warningIcon = `
<svg width="20" height="20" viewBox="0 0 20 20" fill="none" xmlns="http://www.w3.org/2000/svg">
	<path fill-rule="evenodd" clip-rule="evenodd"
		d="M9.43998 0.672311C8.7639 0.731551 8.34938 0.792231 7.88278 0.900191C5.60786 1.42659 3.59126 2.81123 2.2759 4.75001C1.21062 6.32017 0.660522 8.10801 0.660522 10C0.660522 11.969 1.25678 13.8258 2.40742 15.44C3.7175 17.2779 5.70576 18.6027 7.90998 19.1066C9.41086 19.4496 11.0523 19.4106 12.52 18.9971C14.7279 18.375 16.609 16.982 17.8636 15.04C18.2023 14.5158 18.4457 14.0384 18.6995 13.4C19.3759 11.6995 19.522 9.72791 19.1065 7.91001C18.637 5.85579 17.4589 3.99209 15.8 2.67903C14.4018 1.57237 12.7721 0.906191 10.98 0.708811C10.706 0.678631 9.65264 0.653671 9.43998 0.672311ZM9.84388 5.30135C9.55192 5.35883 9.31072 5.61595 9.26092 5.92277C9.23486 6.08345 9.23304 10.2565 9.25898 10.4358C9.29482 10.6837 9.44756 10.892 9.67586 11.0044C9.79826 11.0647 9.82472 11.07 9.99998 11.07C10.1752 11.07 10.2017 11.0647 10.3241 11.0044C10.5524 10.892 10.7051 10.6837 10.741 10.4358C10.7669 10.2565 10.7651 6.08345 10.739 5.92277C10.6878 5.60733 10.4486 5.35853 10.1401 5.30003C10.0196 5.27719 9.96536 5.27743 9.84388 5.30135ZM9.85954 12.5597C9.60484 12.5921 9.38812 12.7085 9.19692 12.9156C8.9555 13.1772 8.8655 13.5364 8.95078 13.8982C9.01322 14.1631 9.213 14.4278 9.4614 14.5747C9.59266 14.6523 9.8437 14.72 9.99998 14.72C10.1563 14.72 10.4073 14.6523 10.5386 14.5747C10.787 14.4278 10.9867 14.1631 11.0492 13.8982C11.1345 13.5364 11.0445 13.1772 10.803 12.9156C10.5499 12.6414 10.214 12.5147 9.85954 12.5597Z"
		fill="white" />
</svg>
`;

const closebtn = `
<svg
	width="12"
	height="12"
	viewBox="0 0 12 12"
	fill="none"
	xmlns="http://www.w3.org/2000/svg"
>
	<path
		fill-rule="evenodd"
		clip-rule="evenodd"
		d="M0.46967 0.46967C0.762563 0.176777 1.23744 0.176777 1.53033 0.46967L6 4.93934L10.4697 0.46967C10.7626 0.176777 11.2374 0.176777 11.5303 0.46967C11.8232 0.762563 11.8232 1.23744 11.5303 1.53033L7.06066 6L11.5303 10.4697C11.8232 10.7626 11.8232 11.2374 11.5303 11.5303C11.2374 11.8232 10.7626 11.8232 10.4697 11.5303L6 7.06066L1.53033 11.5303C1.23744 11.8232 0.762563 11.8232 0.46967 11.5303C0.176777 11.2374 0.176777 10.7626 0.46967 10.4697L4.93934 6L0.46967 1.53033C0.176777 1.23744 0.176777 0.762563 0.46967 0.46967Z"
		fill="white"
	/>
</svg>
`;

const encapsulation = (div, input, label, value, button) => {
  div.prepend(input);
  div.append(label);
  label.innerText = value;
	div.append(button);
  return div;
};

const insertSVG = (button) => {
	button.innerHTML = iconTrash;
	return button;
}

const createButton = () => {
	const button = document.createElement("button");
	button.classList.add("delete");
	button.setAttribute("aria-label", "Remover item");
	const svg = insertSVG(button);
	return svg;
};

const createLabel = () => {
  const label = document.createElement("label");
  label.setAttribute("for", "item-1");
  return label;
};

const createCheckbox = () => {
  const checkbox = document.createElement("input");
  checkbox.setAttribute("type", "checkbox");
  checkbox.classList.add("check");
  return checkbox;
};

const createDiv = () => {
  const div = document.createElement("div");
  div.classList.add("item");
  return div;
};

form.addEventListener("submit", (event) => {
  event.preventDefault();

  let value = input.value;

	input.value = "";
	input.focus();

  const div = createDiv();
  const checkbox = createCheckbox();
  const label = createLabel();
  const button = createButton();
	
  const finalItem = encapsulation(div, checkbox, label, value, button);

  containerItems.append(finalItem);

	button.addEventListener("click", () => {
		const divAlert = document.createElement("div");
		divAlert.classList.add("alert");
		divAlert.innerHTML = warningIcon;
		
		const paragraphAlert = document.createElement("p");
		paragraphAlert.classList.add("alert-message");
		paragraphAlert.innerText = "O item foi removido da lista";
		divAlert.append(paragraphAlert);

		const buttonClose = document.createElement("button");
		buttonClose.classList.add("alert-close");
		buttonClose.innerHTML = closebtn;
		divAlert.append(buttonClose);

		main.append(divAlert);
		divAlert.classList.add("show");

		setTimeout(() => {
			divAlert.classList.remove("show");
		}, 3000);

		finalItem.remove();
	});
});
