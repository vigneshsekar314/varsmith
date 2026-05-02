
function show(varToPrint: any, varName: string = "") {
  if (varName === "") {
    console.log(varToPrint);
    return;
  }
  console.log(`${varName}: ${varToPrint}`);
}

export { show };
