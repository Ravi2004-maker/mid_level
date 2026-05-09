# Debugging Lab 1: The Race Condition

## Scenario
You have an Express API that increments a view counter in the database whenever a user fetches a module.

## Broken Code
```javascript
app.get('/module/:id', async (req, res) => {
    const { id } = req.params;
    const views = await db.query('SELECT views FROM modules WHERE id = $1', [id]);

    // Simulate processing time
    await new Promise(resolve => setTimeout(resolve, 100));

    const newViews = views + 1;
    await db.query('UPDATE modules SET views = $1 WHERE id = $2', [newViews, id]);

    res.json({ success: true, views: newViews });
});
```

## The Bug
When 100 users request the module simultaneously, the view count only increases by ~5 instead of 100.

## Your Task
1. Identify why the requests are overwriting each other.
2. Fix the SQL query to perform an atomic increment.

## Solution
```javascript
app.get('/module/:id', async (req, res) => {
    const { id } = req.params;
    // Atomic increment directly in the database
    const result = await db.query(
        'UPDATE modules SET views = views + 1 WHERE id = $1 RETURNING views',
        [id]
    );
    res.json({ success: true, views: result.rows[0].views });
});
```
