export interface IScore {
    value: number|undefined,
    field : 15|16|"D"|17|"T"|18|19|41|20|"B"|null;
    fieldOrder:number;
    initialScore:number
    // getScoreValue(): number;
}

export class Score implements IScore {
    value:number|undefined= undefined;
    field: 15 | 16 | "D" | 17 | "T" | 18 | 19 | 41 | 20 | "B"|null = null;
    fieldOrder: number;
    initialScore: number = 0;


    constructor(field :  15 | 16 | "D" | 17 | "T" | 18 | 19 | 41 | 20 | "B", value:number|undefined, initialValue:number|undefined = undefined) {
        this.field = field;
        this.value = value;

        if (initialValue !== undefined)
            this.initialScore = initialValue;

        switch (field) {
            case 15:
                this.fieldOrder=1;
                break;
            case 16:
                this.fieldOrder=2;
                break;
            case "D":
                this.fieldOrder=3;
                break;
            case 17:
                this.fieldOrder=4;
                break;
            case "T":
                this.fieldOrder=5;
                break;
            case 18:
                this.fieldOrder=6;
                break;
            case 19:
                this.fieldOrder=7;
                break;
            case 41:
                this.fieldOrder=8;
                break;
            case 20:
                this.fieldOrder=9;
                break;
            case "B":
                this.fieldOrder=10;
                break;
        }

    }

    // getScoreValue = () => {

    //     if (this.field === ("T"||"D"))
    //     {
    //         return this.value;
    //     }

    //     if (this.field === ("B")) 
    //     {
    //         return this.hits * 25;
    //     }

    //     if(this.field === 41 && this.hits !== 0) 
    //     {
    //         return 41;
    //     }
    //     if (this.field === (15||16||17||18||19||20)) {
    //         console.log("Getting score value:", this.hits ,this.field);
    //         return this.hits * parseInt(this.field.toString());
    //     }

    //     return 0;
    // }

}