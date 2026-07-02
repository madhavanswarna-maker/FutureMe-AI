public class CareerController {

public static void main(
String[] args
){

CareerService service =

new CareerService();

String result=

service.predict(
8,
3,
3
);

System.out.println(

"Prediction: "

+

result

);

}

}