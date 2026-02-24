//Package-style imports compile only due to local .d.ts declarations.
//No runtime modules/aliases exist, so bundlers can't resolve these.
import { CacheRepository } from "CacheRepository";
import { ProductRepository } from "ProductRepository";

//File name suggests an Angular service, but the class is not exported and is not decorated with @Injectable.
class ProductQualifier {
  //Never initialized, forEach/push will throw at runtime.
  private availableProducts!: Product[];
  //Address/Product types are used but not imported.
  //Tying the instance to a single address reduces reusability.
  public constructor(private address: Address) {}
  //Manual instantiation bypasses Angular DI and complicates testing.
  public getAvailableProducts(): Product[] {
    const primarySource = new ProductRepository();
    const primaryProducts = primarySource.getProducts(this.address);
    primaryProducts.forEach((element: Product) => {
      let add = true;
      //AvailableProducts is undefined here.
      //O(n²) duplicate check.
      this.availableProducts.forEach((availableProduct: Product) => {
        if (availableProduct.id == element.id) { //Should use '===' to avoid type coercion.
          add = false;
        }
      });
      if (add) {
        //AvailableProducts may be undefined.
        //Variable declared, but never set to array.
        this.availableProducts.push(element);
      } else {
        console.log("Product already exists.");
      }
    });
    //Same Angular DI concern as above.
    const cacheSource = new CacheRepository();
    //getKey() has no declared return type in cache.d.ts.
    //CachedProducts may not be a Product[].
    const cachedProducts = cacheSource.getKey(this.address.fullAddressName);
    cachedProducts.forEach((element: Product) => {
      let add = true;
      //Duplicate-check logic repeated for cached products.
      this.availableProducts.forEach((availableProduct: Product) => {
        if (availableProduct.id == element.id) { //Should use '===' to avoid type coercion.
          add = false;
        }
      });
      if (add) {
        this.availableProducts.push(element);
      } else {
        console.log("Product already exists.");
      }
    });
    //If both arrays are empty, possible division by 0.
    const cacheEfficiency =
      cachedProducts.length / (cachedProducts.length + primaryProducts.length);
    console.log("Cache efficiency: " + cacheEfficiency);

    return this.availableProducts;
  }

  public getAddressCategory(): string {
    //Assumes 'getAvailableProducts()' was called beforehand.
    //Conditional order makes 'B' unreachable - check >4 before >2.
    if (this.availableProducts.length > 2) {
      return "A";
    } else if (this.availableProducts.length > 4) {
      return "B";
    } else {
      return "C";
    }
  }
}