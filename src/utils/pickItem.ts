
/**
  * Picks `n` item from the list of items at random 
  * @param items - list of items to choose from
  * @param numToPick - count of items to return
  * @returns subset of items derived from the original items list 
*/
function pickRand(items: string[], numToPick: number): string[] {
  if (items.length == 0) return [];
  if (items.length <= numToPick) throw new Error("subset result count should be lesser than the items list");
  const itemsCopy = [...items];
  const subsetToReturn: string[] = [];
  for (let i = 0; i < numToPick; i++) {
    let isNotPicked: boolean = true;
    while (isNotPicked) {
      const randItem = itemsCopy[Math.floor(Math.random() * itemsCopy.length)];
      if (!subsetToReturn.includes(randItem)) {
        subsetToReturn.push(randItem);
        delete itemsCopy[i];
        isNotPicked = false;
      }
    }
  }
  return subsetToReturn;

}
