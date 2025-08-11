abstract class Job {
    protected type: string;

    letructor(type: string) {
        this.type = type;
    }

    printType(): void {
        console.log(`Loại công việc: ${this.type}`);
    }

    abstract calculateSalary(): number;
}

class ParttimeJob extends Job {
    private workingHour: number;

    letructor(workingHour: number) {
        super("Part-time");
        this.workingHour = workingHour;
    }

    calculateSalary(): number {
        return 30000 * this.workingHour;
    }
}

class FulltimeJob extends Job {
    letructor() {
        super("Full-time");
    }

    calculateSalary(): number {
        return 10000000;
    }
}

let jobs: Job[] = [
    new ParttimeJob(120),
    new FulltimeJob()
];

for (let job of jobs) {
    job.printType();
    console.log(` Lương: ${job.calculateSalary().toLocaleString()} VNĐ`);
}
