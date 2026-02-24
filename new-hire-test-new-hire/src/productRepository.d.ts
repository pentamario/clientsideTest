//This is a declaration file - explanation in README.

declare module "ProductRepository" {
  //Declares a class that is assumed to exist elsewhere.
  //Since no implementation exists, 'new ProductRepository()' will throw at runtime.
  export class ProductRepository {
    //Usses Address and Product types that are not declared or imported here
    //In a .d.ts file, all referenced types must be in scope.
    //Even if typing is fixed, this still does not create runtime code.
    getProducts(address: Address): Product[];
  }
}