import { Injectable } from "@angular/core";
import { environment } from "../../environments/environment";
import { IApiResponse, LoginRequest } from "../model/interface/master";
import { map, Observable } from "rxjs";
import { HttpClient } from "@angular/common/http";
import { jwtDecode } from "jwt-decode";
@Injectable({
  providedIn: "root",
})
export class AuthService {
  private tokenKey = "token";
  apiUrl: string = environment.apiUrl;
  constructor(private http: HttpClient) {}

  //Login
  login(obj: LoginRequest): Observable<IApiResponse> {
    return this.http.post<IApiResponse>(this.apiUrl + "Auth/Login", obj).pipe(
      map((response) => {
        if (response.isSuccess) {
          localStorage.setItem(this.tokenKey, response.data);
        }
        return response;
      })
    );
  }

  isLoggedId(): boolean {
    const token = this.getToken();
    if (!token) return false;
    return !this.isTokenExpired();
  }

  getUserDetail() {
    const token = this.getToken();
    if (!token) return null;
    const decodeToken: any = jwtDecode(token);
    const userDetail = {
      id: decodeToken.nameid,
      fullName: decodeToken.name,
      email: decodeToken.email,
      roles: decodeToken.role || [],
    };
    return userDetail;
  }

  private isTokenExpired() {
    const token = this.getToken();
    if (!token) return true;
    const decoded = jwtDecode(token);
    const isTokenExpired = Date.now() >= decoded["exp"]! * 1000;
    if (isTokenExpired) this.logout();
    return isTokenExpired;
  }

  getRoles = (): string[] | null => {
    const token = this.getToken();
    if (!token) return null;

    const decodedToken: any = jwtDecode(token);
    return decodedToken.role || null;
  };

  logout = (): void => {
    localStorage.removeItem(this.tokenKey);
  };
  getToken = (): string | null => localStorage.getItem(this.tokenKey) || "";
}
