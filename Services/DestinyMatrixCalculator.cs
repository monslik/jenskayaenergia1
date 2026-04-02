namespace SiteJenskaiaEnergia.Services;

/// <summary>Упрощённая психоматрица Пифагора + число жизненного пути по дате рождения.</summary>
public static class DestinyMatrixCalculator
{
    public static DestinyMatrixResult Compute(int day, int month, int year)
    {
        if (year < 1900 || year > 2100)
            throw new ArgumentOutOfRangeException(nameof(year));
        if (month is < 1 or > 12)
            throw new ArgumentOutOfRangeException(nameof(month));
        var dim = DateTime.DaysInMonth(year, month);
        if (day < 1 || day > dim)
            throw new ArgumentOutOfRangeException(nameof(day));

        var digits = $"{day:00}{month:00}{year}".Select(c => c - '0').ToArray();
        var counts = new int[10];
        foreach (var d in digits)
            if (d is >= 1 and <= 9)
                counts[d]++;

        var lifePath = ReduceSum(digits.Sum(d => d));
        var dayNum = ReduceSum(day);
        var monthNum = ReduceSum(month);
        var yearNum = ReduceSum(year);

        return new DestinyMatrixResult(day, month, year, counts, lifePath, dayNum, monthNum, yearNum);
    }

    private static int ReduceSum(int n)
    {
        n = Math.Abs(n);
        while (n > 9 && n != 11 && n != 22 && n != 33)
        {
            var s = 0;
            while (n > 0)
            {
                s += n % 10;
                n /= 10;
            }
            n = s;
        }
        return n;
    }
}

public record DestinyMatrixResult(
    int Day,
    int Month,
    int Year,
    int[] DigitCounts,
    int LifePath,
    int DayNumber,
    int MonthNumber,
    int YearNumber
);
