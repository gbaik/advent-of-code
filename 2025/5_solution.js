import fs from 'fs';
import rl from 'readline';

class Cafeteria {
    constructor() {}

    async getSolution() {
        let partOneSolution = 0;
        let partTwoSolution = 0;

        const [rawIDRanges, ingredients] = await this.processTextFile();
        const sortedIDRanges = this.sortIDRanges(rawIDRanges);
        const mergedIDRanges = this.mergeIDRanges(sortedIDRanges);

        for (const ingredient of ingredients) {
            if (!this.isSpoiled(mergedIDRanges, ingredient)) {
                partOneSolution++;
            }
        }

        for (const [freshIDStart, freshIDEnd] of mergedIDRanges) {
            partTwoSolution += (freshIDEnd - freshIDStart) + 1;
        }

        return [partOneSolution, partTwoSolution];
    }

    private

    async processTextFile() {
        const rawIDRanges = [];
        const ingredients = [];
        let fileStream;
        let readline;
        let isIngredient = false;

        try {
            fileStream = fs.createReadStream("5_input.txt");
            readline = rl.createInterface({
                input: fileStream,
            });

            for await (let line of readline) {
                line = line.trim();

                if (line === "") {
                    isIngredient = true;
                    continue;
                }

                if (isIngredient) {
                    ingredients.push(Number(line));
                } else {
                    rawIDRanges.push(line.split("-").map(Number))
                }
                
            }
            // console.log('File processing complete.');
        } catch (error) {
            console.error(`Error processing file: ${error.message}`);
        } finally {
            if (fileStream) {
                fileStream.destroy();
            }

            if (readline) {
                readline.close();
            }
        }

        return [rawIDRanges, ingredients];
    }

    sortIDRanges(IDRanges) {
        return IDRanges.sort((IDA, IDB) => IDA[0] - IDB[0]);
    }

    mergeIDRanges(IDRanges) {
        let output = [IDRanges[0]];
    
        for (let i = 1; i < IDRanges.length; i++) {
            let current = IDRanges[i];
            let last = output[output.length - 1];
            
            if (current[0] <= last[1]) {
                last[1] = Math.max(last[1], current[1]);
            } else {
                output.push(current);
            }
        }

        return output;
    }

    isSpoiled(freshIDRanges, ID) {
        let startIndex = 0;
        let endIndex = freshIDRanges.length - 1;
        
        while (startIndex <= endIndex) {
            const midIndex = Math.floor((startIndex + endIndex) / 2);
            const [leftID, rightID] = freshIDRanges[midIndex];

            if (ID >= leftID && ID <= rightID) {
                return false;
            } else if (ID < leftID) {
                endIndex = midIndex - 1;
            }  else if (ID > rightID)  {
                startIndex = midIndex + 1;
            } else {
                return true;
            }
        }

        return true;
    }
}

const cafeteria = new Cafeteria();

console.log(await cafeteria.getSolution());