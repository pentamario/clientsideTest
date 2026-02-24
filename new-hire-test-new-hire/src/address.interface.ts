//Interface is not exported, other files cannot import it.

interface Address {
    id: string;
    fullAddressName: string;
    city: string    //Missing semicolon.
    street: string;
    streetNumber: string;
}