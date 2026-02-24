//This is a declaration file - explanation in README.

declare module 'CacheRepository' {
    //Declares a class that is assumed to exist elsewhere.
    //Since no implementation exists, 'new CacheRepository()' will throw at runtime.
    export class CacheRepository {
        //Missing return type. 
        //Declaration files must fully describe method signatures.
        getKey(key: string) //Missing semicolon.
    }
}