import httpCommon from "../../services/httpCommon";
import { ApplicationUser, Club } from "../model/ClubModels"

class GenericDataService<T> {

    constructor(arg:string) {
        this.rootUrl = `/${arg}`;
    }

    private rootUrl : string;

    getAll() {
        return httpCommon.get<T[]>(this.rootUrl);
    }

    get(id:string) {
        return httpCommon.get<T>(`${this.rootUrl}/${id}`);
    }

    create(data:T) {
        return httpCommon.post<T>(this.rootUrl, data);
    }

    update(data:T, id:string) {
        return httpCommon.put<T>(`${this.rootUrl}/${id}`, data)
    }

    delete(id: string) {
        return httpCommon.delete<any>(`${this.rootUrl}/${id}`);
    }

    deleteAll() {
        return httpCommon.delete<any>(`${this.rootUrl}/`);
    }
}

export const ClubDataService =  new GenericDataService<Club>("clubs");
export const UserDataService = new GenericDataService<ApplicationUser>("users");

