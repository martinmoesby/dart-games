import React from 'react';

// import { push, remove, update, child, get } from "firebase/database";
// import { IFive0OneGameState } from "../501/state/state";
// import database  from "./Firebase";

// // interface IDataservice<T> {
// //     getAll(): T[];
// //     create(item:T): T;
// //     update(item:T): T,
// //     delete(key:string):void,
// //     deleteAll():void

// // }

// const db = new database();

// class Five0OneDataservice {
    
//     getAll() {
//         const data = get(db.five0onegames());
//         return data;
//     }

//     create(item: IFive0OneGameState) {
//         return push(db.five0onegames(),item);
//     }

//     update(item: IFive0OneGameState) {
//         return update(db.five0onegames(),item);
//     }

//     delete(key: string): void {
//         const item = child(db.five0onegames(),key);
//         remove(item);
//     }

//     deleteAll(): void {
//         remove(db.five0onegames());
//     }

// }

// export default new Five0OneDataservice();