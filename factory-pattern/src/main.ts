interface Exchange {
    exchangeId: number;
    exchangeName: string;

    getId(): number;
    getName(): string;
}

class OkxService implements Exchange {

    exchangeId: number = 0;
    exchangeName: string = "OKX";

    getId(): number {
        return this.exchangeId
    }

    getName(): string {
        return this.exchangeName
    }
}

class BinanceService implements Exchange {

    exchangeId: number = 1;
    exchangeName: string = "Biance";

    getId(): number {
        return this.exchangeId
    }

    getName(): string {
        return this.exchangeName
    }
}

function main() {
    const okxService = new OkxService();
    const bianceService = new BinanceService();
    
    const okxId = okxService.getId();
    const binanceId = bianceService.getId();

    console.log(`Okx id = ${okxId}, Binance id = ${binanceId}`);
}

main();