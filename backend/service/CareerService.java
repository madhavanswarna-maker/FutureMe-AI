public class CareerService {

public String predict(
double cgpa,
int skills,
int hours
)
{

double score=

(cgpa*10)

+

(skills*15)

+

(hours*10);

if(score>=140)
return
"Software Developer";

else if(score>=100)
return
"Intermediate Developer";

else
return
"Beginner";

}

}