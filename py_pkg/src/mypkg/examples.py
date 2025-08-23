def add(a, b):
    """Return the sum of a and b."""
    return a + b


def mean(values):
    """Compute the arithmetic mean of a sequence of numbers.
    Returns None for empty input.
    """
    if not values:
        return None
    return sum(values) / len(values)


def describe(values):
    """Return a simple dict with count, min, max, and mean."""
    if not values:
        return {"count": 0, "min": None, "max": None, "mean": None}
    return {
        "count": len(values),
        "min": min(values),
        "max": max(values),
        "mean": mean(values),
    }

