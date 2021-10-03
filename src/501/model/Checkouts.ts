
export class ChekcoutScore  {
    value:number|"Bull" = 0;
    modifier : "T"|"D"|"" = "";

    constructor (value:number|"Bull", modifier:"T"|"D"|"") {
        this.value = value;
        this.modifier = modifier;

    }

    toString = () => {
        return `${this.modifier}${this.value}`;
    }
}

export class CheckoutValue  {
    value:number = 0;
    scores:ChekcoutScore[] = [];


    constructor (value:number, scores:ChekcoutScore[]) {
        this.value=value;
        this.scores = scores;
    }


    toString = () => {
        return this.scores.map(item => {
            return `${item.toString()} `;
        }).reduce((total:string, current:string, index:number) => {
            return total + ' ' + current;
        },"");
    }
}

export class Checkout {
    checkouts:CheckoutValue[] = [];
    
    constructor() {
        this.initCheckouts();
    }

    getCheckOut = (value:number) : string|null => {

        const checkout = this.checkouts.filter(flt => {
            return flt.value === value;
        });
        try {
        console.log(checkout);

        if (checkout.length === 0) return null;

        return checkout[0].toString();
        } catch (error) {
        console.error(error);
        return null;
        }

    }


    private initCheckouts = () => {
        this.checkouts.push(new CheckoutValue(170,[ new ChekcoutScore(20,"T"),new ChekcoutScore(20, "T"), new ChekcoutScore("Bull", "D") ]));

        this.checkouts.push( new CheckoutValue(167,[ new ChekcoutScore(20,"T"),new ChekcoutScore(19,"T"), new ChekcoutScore("Bull","D") ]));
        this.checkouts.push( new CheckoutValue(164,[ new ChekcoutScore(20,"T"),new ChekcoutScore(18,"T"), new ChekcoutScore("Bull","D") ]));
        this.checkouts.push( new CheckoutValue(161,[ new ChekcoutScore(20,"T"),new ChekcoutScore(17,"T"), new ChekcoutScore("Bull","D") ]));
        this.checkouts.push( new CheckoutValue(160,[ new ChekcoutScore(20,"T"),new ChekcoutScore(20,"T"), new ChekcoutScore(20,"D") ]));

        this.checkouts.push( new CheckoutValue(158,[ new ChekcoutScore(20,"T"),new ChekcoutScore(16,"T"), new ChekcoutScore("Bull","D") ]));
        this.checkouts.push( new CheckoutValue(157,[ new ChekcoutScore(20,"T"),new ChekcoutScore(19,"T"), new ChekcoutScore(20,"D") ]));
        this.checkouts.push( new CheckoutValue(156,[ new ChekcoutScore(20,"T"),new ChekcoutScore(20,"T"), new ChekcoutScore(18,"D") ]));
        this.checkouts.push( new CheckoutValue(155,[ new ChekcoutScore(20,"T"),new ChekcoutScore(15,"T"), new ChekcoutScore("Bull","D") ]));
        this.checkouts.push( new CheckoutValue(154,[ new ChekcoutScore(20,"T"),new ChekcoutScore(18,"T"), new ChekcoutScore(20,"D") ]));
        this.checkouts.push( new CheckoutValue(153,[ new ChekcoutScore(20,"T"),new ChekcoutScore(19,"T"), new ChekcoutScore(17,"D") ]));
        this.checkouts.push( new CheckoutValue(152,[ new ChekcoutScore(20,"T"),new ChekcoutScore(20,"T"), new ChekcoutScore(16,"D") ]));
        this.checkouts.push( new CheckoutValue(151,[ new ChekcoutScore(20,"T"),new ChekcoutScore(20,"T"), new ChekcoutScore("Bull","D") ]));
        this.checkouts.push( new CheckoutValue(150,[ new ChekcoutScore(20,"T"),new ChekcoutScore(17,"T"), new ChekcoutScore(20,"D") ]));

        this.checkouts.push(new CheckoutValue(149,[ new ChekcoutScore(20,"T"),new ChekcoutScore(19,"T"), new ChekcoutScore(16,"D")]));
        this.checkouts.push(new CheckoutValue(148,[ new ChekcoutScore(20,"T"),new ChekcoutScore(16,"T"), new ChekcoutScore(20,"D")]));
        this.checkouts.push(new CheckoutValue(147,[ new ChekcoutScore(20,"T"),new ChekcoutScore(17,"T"), new ChekcoutScore(18,"D")]));
        this.checkouts.push(new CheckoutValue(146,[ new ChekcoutScore(20,"T"),new ChekcoutScore(18,"T"), new ChekcoutScore(16,"D")]));
        this.checkouts.push(new CheckoutValue(145,[ new ChekcoutScore(20,"T"),new ChekcoutScore(15,"T"), new ChekcoutScore(20,"D")]));
        this.checkouts.push(new CheckoutValue(144,[ new ChekcoutScore(20,"T"),new ChekcoutScore(20,"T"), new ChekcoutScore(12,"D")]));
        this.checkouts.push(new CheckoutValue(143,[ new ChekcoutScore(20,"T"),new ChekcoutScore(17,"T"), new ChekcoutScore(16,"D")]));
        this.checkouts.push(new CheckoutValue(142,[ new ChekcoutScore(20,"T"),new ChekcoutScore(14,"T"), new ChekcoutScore(20,"D")]));
        this.checkouts.push(new CheckoutValue(141,[ new ChekcoutScore(20,"T"),new ChekcoutScore(19,"T"), new ChekcoutScore(12,"D")]));
        this.checkouts.push(new CheckoutValue(140,[ new ChekcoutScore(20,"T"),new ChekcoutScore(16,"T"), new ChekcoutScore(16,"D")]));
        
        this.checkouts.push(new CheckoutValue(139,[ new ChekcoutScore(20,"T"),new ChekcoutScore(13,"T"), new ChekcoutScore(20,"D")]));
        this.checkouts.push(new CheckoutValue(138,[ new ChekcoutScore(20,"T"),new ChekcoutScore(18,"T"), new ChekcoutScore(12,"D")]));
        this.checkouts.push(new CheckoutValue(137,[ new ChekcoutScore(19,"T"),new ChekcoutScore(16,"T"), new ChekcoutScore(16,"D")]));
        this.checkouts.push(new CheckoutValue(136,[ new ChekcoutScore(20,"T"),new ChekcoutScore(20,"T"), new ChekcoutScore(8,"D")]));
        this.checkouts.push(new CheckoutValue(135,[ new ChekcoutScore(20,"T"),new ChekcoutScore(17,"T"), new ChekcoutScore(12,"D")]));
        this.checkouts.push(new CheckoutValue(134,[ new ChekcoutScore(20,"T"),new ChekcoutScore(14,"T"), new ChekcoutScore(16,"D")]));
        this.checkouts.push(new CheckoutValue(133,[ new ChekcoutScore(20,"T"),new ChekcoutScore(19,"T"), new ChekcoutScore(8,"D")]));
        this.checkouts.push(new CheckoutValue(132,[ new ChekcoutScore(20,"T"),new ChekcoutScore(16,"T"), new ChekcoutScore(12,"D")]));
        this.checkouts.push(new CheckoutValue(131,[ new ChekcoutScore(20,"T"),new ChekcoutScore(13,"T"), new ChekcoutScore(16,"D")]));
        this.checkouts.push(new CheckoutValue(130,[ new ChekcoutScore(20,"T"),new ChekcoutScore(18,"T"), new ChekcoutScore(8,"D")]));
        
        this.checkouts.push(new CheckoutValue(129,[ new ChekcoutScore(19,"T"),new ChekcoutScore(16,"T"), new ChekcoutScore(12,"D")]));
        this.checkouts.push(new CheckoutValue(128,[ new ChekcoutScore(18,"T"),new ChekcoutScore(14,"T"), new ChekcoutScore(16,"D")]));
        this.checkouts.push(new CheckoutValue(127,[ new ChekcoutScore(20,"T"),new ChekcoutScore(17,"T"), new ChekcoutScore(8,"D")]));
        this.checkouts.push(new CheckoutValue(126,[ new ChekcoutScore(19,"T"),new ChekcoutScore(19,""), new ChekcoutScore("Bull","D")]));
        this.checkouts.push(new CheckoutValue(125,[ new ChekcoutScore(18,"T"),new ChekcoutScore(13,"T"), new ChekcoutScore(16,"D")]));
        this.checkouts.push(new CheckoutValue(124,[ new ChekcoutScore(20,"T"),new ChekcoutScore(16,"T"), new ChekcoutScore(8,"D")]));
        this.checkouts.push(new CheckoutValue(123,[ new ChekcoutScore(19,"T"),new ChekcoutScore(14,"T"), new ChekcoutScore(12,"D")]));
        this.checkouts.push(new CheckoutValue(122,[ new ChekcoutScore(18,"T"),new ChekcoutScore(20,"T"), new ChekcoutScore(4,"D")]));
        this.checkouts.push(new CheckoutValue(121,[ new ChekcoutScore(17,"T"),new ChekcoutScore(18,"T"), new ChekcoutScore(8,"D")]));
        this.checkouts.push(new CheckoutValue(120,[ new ChekcoutScore(20,"T"),new ChekcoutScore(20,""), new ChekcoutScore(20,"D")]));
        
        this.checkouts.push(new CheckoutValue(119,[ new ChekcoutScore(19,"T"),new ChekcoutScore(10,"T"), new ChekcoutScore(16,"D")]));
        this.checkouts.push(new CheckoutValue(118,[ new ChekcoutScore(18,"T"),new ChekcoutScore(16,"T"), new ChekcoutScore(8,"D")]));
        this.checkouts.push(new CheckoutValue(117,[ new ChekcoutScore(20,"T"),new ChekcoutScore(17,""), new ChekcoutScore(20,"D")]));
        this.checkouts.push(new CheckoutValue(116,[ new ChekcoutScore(20,"T"),new ChekcoutScore(16,""), new ChekcoutScore(20,"D")]));
        this.checkouts.push(new CheckoutValue(115,[ new ChekcoutScore(19,"T"),new ChekcoutScore(18,""), new ChekcoutScore(20,"D")]));
        this.checkouts.push(new CheckoutValue(114,[ new ChekcoutScore(20,"T"),new ChekcoutScore(14,""), new ChekcoutScore(20,"D")]));
        this.checkouts.push(new CheckoutValue(113,[ new ChekcoutScore(19,"T"),new ChekcoutScore(16,""), new ChekcoutScore(20,"D")]));
        this.checkouts.push(new CheckoutValue(112,[ new ChekcoutScore(20,"T"),new ChekcoutScore(20,""), new ChekcoutScore(16,"D")]));
        this.checkouts.push(new CheckoutValue(111,[ new ChekcoutScore(19,"T"),new ChekcoutScore(14,""), new ChekcoutScore(20,"D")]));






    }
    
}