export const setNumber = (value: string): string => {
    let newValue = "";

    value.split("").forEach((character: string) => {
      if (["0","1","2","3","4","5","6","7","8","9", "."].includes(character)) {
        newValue += character;
      }
    })

    let indexToStart = 0;
    for(let i = 0; i < newValue.length; i++) {
      if (Number(newValue[i]) > 0) {
        indexToStart = i;
        break;
      }
    }

    return newValue.slice(indexToStart);
  }